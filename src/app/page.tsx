'use client';

import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { PortfolioChart } from '@/components/PortfolioChart';
import { PortfolioEvolutionChart } from '@/components/PortfolioEvolutionChart';
import { PerformanceCards } from '@/components/PerformanceCards';
import { AssetsTable } from '@/components/AssetsTable';
import { NewsFeed } from '@/components/NewsFeed';

import { RealEstateAsset } from '@/types';
import { CryptoAsset } from '@/components/crypto/CryptoList';

interface EnrichedAsset {
  id: string;
  isin: string;
  name: string;
  quantity: number;
  average_price: number;
  current_price?: number;
  total_value: number;
  performance_percent: number;
  performance_value: number;
}

export default function Dashboard() {
  const [assets, setAssets] = useState<EnrichedAsset[]>([]);
  const [realEstateAssets, setRealEstateAssets] = useState<RealEstateAsset[]>([]);
  const [cryptoAssets, setCryptoAssets] = useState<CryptoAsset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [assetsRes, realEstateRes, cryptoRes] = await Promise.all([
          fetch('/api/assets'),
          fetch('/api/real-estate'),
          fetch('/api/crypto')
        ]);

        const assetsData = await assetsRes.json();
        const realEstateData = await realEstateRes.json();
        const cryptoData = await cryptoRes.json();

        if (Array.isArray(assetsData)) {
          setAssets(assetsData);
        } else {
          console.error('API did not return an array for assets:', assetsData);
          setAssets([]);
        }

        if (Array.isArray(realEstateData)) {
          setRealEstateAssets(realEstateData);
        } else {
          console.error('API did not return an array for real estate:', realEstateData);
          setRealEstateAssets([]);
        }

        if (Array.isArray(cryptoData)) {
          setCryptoAssets(cryptoData);
        } else {
          console.error('API did not return an array for crypto:', cryptoData);
          setCryptoAssets([]);
        }
      } catch (error) {
        console.error('Failed to fetch data', error);
        setAssets([]);
        setRealEstateAssets([]);
        setCryptoAssets([]);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Calculate totals
  const financialTotal = assets.reduce((acc, curr) => acc + (curr.total_value || 0), 0);
  const realEstateTotal = realEstateAssets.reduce((acc, curr) => acc + curr.estimated_value, 0);
  const cryptoTotal = cryptoAssets.reduce((acc, curr) => acc + (curr.total_value || 0), 0);
  const totalValue = financialTotal + realEstateTotal + cryptoTotal;

  const financialInvested = assets.reduce((acc, curr) => acc + (curr.quantity * curr.average_price), 0);
  const realEstateInvested = realEstateAssets.reduce((acc, curr) => acc + curr.purchase_price, 0);
  const cryptoInvested = cryptoAssets.reduce((acc, curr) => acc + (curr.quantity * curr.purchase_price), 0);
  const totalInvested = financialInvested + realEstateInvested + cryptoInvested;

  const totalPerformance = totalValue - totalInvested;
  const totalPerformancePercent = totalInvested > 0 ? (totalPerformance / totalInvested) * 100 : 0;

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header with large value display */}
        <div className="mb-8">
          <div className="flex items-baseline gap-2 mb-2">
            <h1 className="text-sm font-medium text-gray-400">Patrimoine brut (Financier + Immobilier + Crypto)</h1>
            <button className="text-xs text-gray-500 hover:text-gray-400">
              Toutes les catégories
            </button>
            <button className="text-xs text-gray-500 hover:text-gray-400">7 jours</button>
          </div>

          {loading ? (
            <div className="h-16 w-64 bg-gray-800 animate-pulse rounded"></div>
          ) : (
            <div className="flex items-baseline gap-4">
              <div className="text-5xl font-bold text-white">
                {new Intl.NumberFormat('fr-FR', {
                  style: 'currency',
                  currency: 'EUR',
                  minimumFractionDigits: 0
                }).format(totalValue)}
              </div>
              <div className={`text-lg font-medium ${totalPerformance >= 0 ? 'text-green' : 'text-red'}`}>
                {totalPerformance >= 0 ? '+' : ''}{new Intl.NumberFormat('fr-FR', {
                  style: 'currency',
                  currency: 'EUR',
                  minimumFractionDigits: 0
                }).format(totalPerformance)}
                <span className="ml-2 text-sm">
                  ({totalPerformance >= 0 ? '+' : ''}{totalPerformancePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Chart takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg h-96 overflow-hidden">
              <PortfolioEvolutionChart />
            </div>
          </div>

          {/* Allocation chart */}
          <div>
            <PortfolioChart assets={assets} totalValue={totalValue} />
          </div>
        </div>

        {/* Performance Cards */}
        <div className="mb-8">
          <PerformanceCards assets={assets} />
        </div>

        {/* Assets Table + News Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AssetsTable assets={assets} />
          </div>
          <div>
            <NewsFeed />
          </div>
        </div>
      </main>
    </div>
  );
}

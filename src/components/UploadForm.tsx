'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, CheckCircle, AlertCircle, FileSpreadsheet } from 'lucide-react';

export function UploadForm() {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
            setStatus('idle');
            setMessage('');
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setStatus('idle');
        setMessage('');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setMessage(`Portefeuille mis à jour ! ${data.count || ''} actifs traités.`);
                setFile(null);
            } else {
                setStatus('error');
                setMessage(data.error || 'Une erreur est survenue.');
            }
        } catch (error) {
            setStatus('error');
            setMessage('Erreur de connexion au serveur.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto border-white/10 bg-card/50 backdrop-blur-sm shadow-2xl">
            <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Upload className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Mettre à jour mon portefeuille</CardTitle>
                <CardDescription>
                    Supporte les fichiers CSV et Excel (.xlsx) exportés de Linxea.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${file ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-white/20'}`}
                >
                    <Input
                        id="file-upload"
                        type="file"
                        accept=".csv, .xlsx, .xls"
                        onChange={handleFileChange}
                        disabled={uploading}
                        className="hidden"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer block">
                        {file ? (
                            <div className="flex flex-col items-center gap-2">
                                <FileSpreadsheet className="h-8 w-8 text-green-500" />
                                <span className="font-medium text-sm">{file.name}</span>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-sm text-muted-foreground">Cliquez pour sélectionner un fichier</span>
                                <span className="text-xs text-muted-foreground/50">CSV ou Excel</span>
                            </div>
                        )}
                    </label>
                </div>

                <Button
                    onClick={handleUpload}
                    disabled={!file || uploading}
                    className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-blue-500/20"
                    size="lg"
                >
                    {uploading ? 'Traitement en cours...' : 'Importer les données'}
                </Button>

                {status === 'success' && (
                    <div className="flex items-center gap-3 p-4 text-sm text-green-400 bg-green-400/10 rounded-lg border border-green-400/20">
                        <CheckCircle className="h-5 w-5 flex-shrink-0" />
                        <span className="font-medium">{message}</span>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex items-center gap-3 p-4 text-sm text-red-400 bg-red-400/10 rounded-lg border border-red-400/20">
                        <AlertCircle className="h-5 w-5 flex-shrink-0" />
                        <span className="font-medium">{message}</span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

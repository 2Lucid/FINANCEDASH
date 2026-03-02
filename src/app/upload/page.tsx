import { Sidebar } from '@/components/Sidebar';
import { UploadForm } from '@/components/UploadForm';

export default function UploadPage() {
    return (
        <div className="flex min-h-screen bg-black">
            <Sidebar />

            <main className="flex-1 ml-64 p-8 flex items-center justify-center">
                <div className="w-full max-w-2xl space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Import de données</h1>
                        <p className="text-gray-400">
                            Importez votre fichier Linxea (CSV ou Excel) pour mettre à jour votre portefeuille.
                        </p>
                    </div>

                    <UploadForm />
                </div>
            </main>
        </div>
    );
}

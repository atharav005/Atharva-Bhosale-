import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Activity, AlertCircle } from 'lucide-react';
import { exchangeToken, saveTokens } from '../utils/strava';

export default function CallbackPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [errorMessage, setErrorMessage] = useState<string>('');

    useEffect(() => {
        const handleCallback = async () => {
            // Check for error from Strava
            const error = searchParams.get('error');
            if (error) {
                setStatus('error');
                setErrorMessage('Authorization was denied. Please try again.');
                setTimeout(() => navigate('/'), 3000);
                return;
            }

            // Get authorization code
            const code = searchParams.get('code');

            if (!code) {
                setStatus('error');
                setErrorMessage('No authorization code received from Strava.');
                setTimeout(() => navigate('/'), 3000);
                return;
            }

            try {
                setStatus('loading');

                // Exchange code for access token
                const tokens = await exchangeToken(code);

                // Save tokens to localStorage
                saveTokens(tokens);

                setStatus('success');

                // Redirect to dashboard after a brief delay
                setTimeout(() => {
                    navigate('/dashboard');
                }, 1500);

            } catch (error) {
                console.error('OAuth error:', error);
                setStatus('error');
                setErrorMessage(
                    error instanceof Error
                        ? error.message
                        : 'Failed to complete authorization. Please try again.'
                );

                // Redirect back to landing page after error
                setTimeout(() => navigate('/'), 3000);
            }
        };

        handleCallback();
    }, [searchParams, navigate]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6bS03NiA0MGMwLTYuNjI3IDUuMzczLTEyIDEyLTEyczEyIDUuMzczIDEyIDEyLTUuMzczIDEyLTEyIDEyLTEyLTUuMzczLTEyLTEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>

            <div className="relative z-10 max-w-md w-full bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col items-center space-y-6">
                    {/* Logo */}
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-2xl">
                        <Activity className="w-12 h-12 text-white" />
                    </div>

                    {/* Loading State */}
                    {status === 'loading' && (
                        <>
                            <div className="flex flex-col items-center space-y-4">
                                <div className="relative">
                                    <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                                </div>
                                <h2 className="text-2xl font-bold text-white text-center">
                                    Connecting to Strava
                                </h2>
                                <p className="text-gray-400 text-center">
                                    Please wait while we complete the authorization...
                                </p>
                            </div>
                        </>
                    )}

                    {/* Success State */}
                    {status === 'success' && (
                        <>
                            <div className="flex flex-col items-center space-y-4">
                                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                                    <svg
                                        className="w-8 h-8 text-green-500"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-white text-center">
                                    Successfully Connected!
                                </h2>
                                <p className="text-gray-400 text-center">
                                    Redirecting to your dashboard...
                                </p>
                            </div>
                        </>
                    )}

                    {/* Error State */}
                    {status === 'error' && (
                        <>
                            <div className="flex flex-col items-center space-y-4">
                                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                                    <AlertCircle className="w-8 h-8 text-red-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-white text-center">
                                    Connection Failed
                                </h2>
                                <p className="text-gray-400 text-center">
                                    {errorMessage}
                                </p>
                                <p className="text-sm text-gray-500 text-center">
                                    Redirecting back to home page...
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

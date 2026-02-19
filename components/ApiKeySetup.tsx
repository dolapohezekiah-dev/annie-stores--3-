
import React from 'react';

export const ApiKeySetup: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-lg border border-red-200 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full mx-auto flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Configuration Needed</h1>
        <p className="text-gray-600 mb-6">
          The Gemini API key is missing. This application cannot run without it.
        </p>
        <div className="text-left bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">How to Fix on Vercel:</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-500">
            <li>Go to your project dashboard on Vercel.</li>
            <li>Navigate to the <span className="font-semibold text-gray-700">Settings</span> tab.</li>
            <li>Click on <span className="font-semibold text-gray-700">Environment Variables</span>.</li>
            <li>Add a new variable with the name <code className="bg-gray-200 text-red-700 px-1 py-0.5 rounded font-mono">API_KEY</code>.</li>
            <li>Paste your Gemini API key into the value field.</li>
            <li>Go to the <span className="font-semibold text-gray-700">Deployments</span> tab, click the latest deployment, and choose <span className="font-semibold text-gray-700">Redeploy</span>.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

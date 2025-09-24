import BotManager from '../components/BotManager';
import CallHistory from '../components/CallHistory';

export default function Home() {
  return (
    <div className="bg-green-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">AI Receptionist Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your OpenMic bots and view call history.</p>
        </header>
        <main className="space-y-12">
          <BotManager />
          <CallHistory />
        </main>
      </div>
    </div>
  );
}
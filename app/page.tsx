export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <div className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl">
          <div>
            <h1 className="text-4xl font-bold">Welcome to Claude</h1>
            <p className="mt-4 text-xl">Your API key is configured and ready to use!</p>
          </div>
        </div>
      </div>
    </main>
  );
}

import { cn } from "@/lib/utils";

export default function JioPlusPage() {
  const videos = [];

  return (
    <main className="h-screen mt-20 p-8">
      <h1 className="text-2xl font-medium mb-6">Jio+ Premium Videos</h1>

      {videos.length === 0 ? (
        <div
          className={cn(
            "flex flex-col items-center justify-center h-[60vh] rounded-lg border border-gray-700"
          )}
        >
          <h2 className="text-2xl font-semibold mb-2">
            Premium Videos Unavailable
          </h2>

          <p className="text-gray-400 text-center max-w-md">
            This demo deployment does not include premium streaming videos.
            Movies and TV shows are fully functional, but the Jio+ premium
            streaming feature has been disabled for this hosted version.
          </p>
        </div>
      ) : (
        <ul
          className={cn(
            "flex gap-4 w-full overflow-scroll scrollbar-hide p-4"
          )}
        >
          {videos.map((video, index) => (
            <div
              key={index}
              className="min-w-[200px] h-[300px] rounded-lg bg-gray-800 flex items-center justify-center"
            >
              <span className="text-gray-400">Video {video.id}</span>
            </div>
          ))}
        </ul>
      )}
    </main>
  );
}

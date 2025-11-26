"use client"

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Logo */}
      <div className="absolute top-1/3 text-center">
        {/* 🔥 Place réservée pour l'image du logo ou une illustration */}
        <img
          src="/assets/images/logo_4.png"   // <-- remplace par ton vrai chemin
          alt="Illustration Venus Finance"
          className="w-24 h-24 mx-auto mb-12 object-contain"
        />
      </div>


      {/* Animated progress bar */}
      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "calc(50% + 40px)" }}>
        <div className="w-80 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-red-500 rounded-full"
            style={{
              boxShadow: "0 0 20px 2px rgba(59, 130, 246, 0.6)",
              animation: "loadingProgress 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes loadingProgress {
          0% {
            width: 0;
            box-shadow: 0 0 20px 2px rgba(59, 130, 246, 0.6);
          }
          50% {
            width: 100%;
            box-shadow: 0 0 20px 2px rgba(59, 130, 246, 0.8);
          }
          100% {
            width: 0;
            box-shadow: 0 0 20px 2px rgba(59, 130, 246, 0.6);
          }
        }
      `}</style>
    </div>
  )
}

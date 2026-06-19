Remove-Item -Recurse -Force "E:\coffe shop dotnet\brewhaven-client"
Set-Location "E:\coffe shop dotnet"
npx -y create-vite@latest brewhaven-client --template react-ts
Set-Location "E:\coffe shop dotnet\brewhaven-client"
npm install
npm install react-router-dom axios framer-motion zustand @tanstack/react-query react-icons react-hot-toast clsx tailwind-merge
npm install -D tailwindcss postcss autoprefixer @types/node
npx tailwindcss init -p

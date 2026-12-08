/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E8",
        ink: "#29231F",
        coffee: "#3B2922",
        sand: "#D8C3A5",
        muted: "#80766D"
      },
      fontFamily: {
        sans: ["Vazirmatn Variable", "Vazirmatn", "Tahoma", "sans-serif"],
        display: ["Vazirmatn Variable", "Vazirmatn", "Tahoma", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(59, 41, 34, .09)"
      }
    }
  },
  plugins: []
};

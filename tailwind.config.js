export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f6fc",
          800: "#0b2b5d",
          900: "#071d41",
          950: "#04132d",
        },
        gold: {
          50: "#fffaf0",
          100: "#fff2cf",
          400: "#efbd4c",
          500: "#dfa526",
          600: "#bd8015",
        },
        germany: { red: "#d52331", yellow: "#f4c400" },
        accent: {
          blue: "#2563eb",
          cyan: "#06b6d4",
          teal: "#0d9488",
          coral: "#f97360",
          violet: "#7c3aed",
        },
      },
      fontFamily: {
        sans: ["Inter Variable", "sans-serif"],
        display: ["Manrope Variable", "sans-serif"],
      },
      backgroundImage: {
        hero: "radial-gradient(circle at 82% 14%, rgba(124, 58, 237, 0.11), transparent 26%), radial-gradient(circle at 66% 88%, rgba(6, 182, 212, 0.12), transparent 26%), linear-gradient(135deg, #f7f9ff 0%, #ffffff 48%, #fff8e8 100%)",
        services:
          "radial-gradient(circle at 8% 15%, rgba(37, 99, 235, 0.08), transparent 24%), radial-gradient(circle at 92% 76%, rgba(13, 148, 136, 0.08), transparent 26%)",
        consultation:
          "radial-gradient(circle at 24% 10%, rgba(124, 58, 237, 0.22), transparent 35%), linear-gradient(135deg, #071d41, #123b78)",
        results:
          "radial-gradient(circle at 8% 22%, rgba(37, 99, 235, 0.26), transparent 28%), radial-gradient(circle at 92% 78%, rgba(124, 58, 237, 0.18), transparent 27%)",
        pathways:
          "radial-gradient(circle at 0 0, rgba(124, 58, 237, 0.08), transparent 27%), radial-gradient(circle at 100% 100%, rgba(6, 182, 212, 0.1), transparent 28%)",
        resources:
          "radial-gradient(circle at 2% 10%, rgba(6, 182, 212, 0.2), transparent 28%), radial-gradient(circle at 92% 88%, rgba(124, 58, 237, 0.22), transparent 28%), linear-gradient(135deg, #071d41, #102f68)",
        faq: "radial-gradient(circle at 0 20%, rgba(37, 99, 235, 0.09), transparent 25%), radial-gradient(circle at 100% 80%, rgba(124, 58, 237, 0.08), transparent 28%)",
        menu: "radial-gradient(circle at 5% 0, rgba(37, 99, 235, 0.13), transparent 28%), radial-gradient(circle at 100% 100%, rgba(124, 58, 237, 0.12), transparent 31%)",
        flag: "linear-gradient( 90deg, #171717 0 33%, #d52331 33% 66%, #f4c400 66% )",
      },
      keyframes: {
        menu: {
          from: { opacity: "0", transform: "translateY(-10px) scale(.98)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: { menu: "menu .22s ease-out both" },
      boxShadow: {
        soft: "0 24px 70px rgba(7,29,65,.12)",
        card: "0 14px 40px rgba(7,29,65,.08)",
      },
    },
  },
};

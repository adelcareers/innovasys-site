tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                brand: {
                    navy: '#0f172a',  // Slate 900
                    blue: '#2563eb',  // Blue 600
                    sky:  '#38bdf8',  // Sky 400
                    grey: '#f8fafc',  // Slate 50
                    dark: '#020617',  // Slate 950
                }
            },
            boxShadow: {
                'glow': '0 0 20px -5px rgba(56, 189, 248, 0.3)', 
            },
            backgroundImage: {
                'hero-gradient': "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
            }
        }
    }
}
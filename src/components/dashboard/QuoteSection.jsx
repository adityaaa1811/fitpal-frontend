export default function QuoteSection() {
    return (
        <div className="bg-gradient-to-r from-primary to-blue-glow p-6 md:p-8 rounded-2xl text-white text-center relative overflow-hidden">
            <div className="relative z-10">
                <h3 className="text-xl md:text-2xl font-bold mb-2">"Build yourself daily."</h3>
                <p className="opacity-80 text-sm">Your daily dose of motivation</p>
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-white/10 backdrop-blur-3xl"></div>
        </div>
    );
}

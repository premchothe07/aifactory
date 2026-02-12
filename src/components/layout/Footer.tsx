const Footer = () => {
    return (
        <footer className="border-t border-white/5 bg-black/80 backdrop-blur-sm py-8 mt-20">
            <div className="container mx-auto px-4 text-center">
                <p className="text-white/40 text-sm">
                    &copy; {new Date().getFullYear()} AI Factory. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export { Footer };

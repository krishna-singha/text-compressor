const Footer = () => {
    return (
        <footer className="bg-background py-6 border-t border-border-light">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} Developed by Krishna Singha. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;

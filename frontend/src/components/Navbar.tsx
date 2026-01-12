import { Menu } from 'lucide-react';

const Navbar = () => {
    return (
        <div className="flex items-center justify-between p-4 bg-secondary border-b border-border md:hidden">
            <h1 className="text-lg font-bold">Colegio Gestión</h1>
            <button className="p-2">
                <Menu size={24} />
            </button>
        </div>
    );
};

export default Navbar;

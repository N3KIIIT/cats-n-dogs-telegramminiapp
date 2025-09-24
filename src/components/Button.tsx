// src/components/Button.tsx
interface ButtonProps {
    onClick: () => void;
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ onClick, children }) => {
    return (
        <button className="fetch-button" onClick={onClick}>
            {children}
        </button>
    );
};

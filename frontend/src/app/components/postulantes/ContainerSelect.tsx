interface ContainerSelectProps {
  title: string;
  description: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
}

export default function ContainerSelect({
  title,
  description,
  icon,
  children,
  className,
}: ContainerSelectProps) {
  return (
    <div
      className={
        className ||
        "flex flex-col items-center bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition"
      }
    >
      <span className="text-indigo-600 text-2xl mb-4">{icon}</span>
      <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
        {title}
      </h3>
      <p className="text-gray-600 text-sm text-center mb-4">{description}</p>
      {children}
    </div>
  );
}

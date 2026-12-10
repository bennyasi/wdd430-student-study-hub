interface PageHeadingProps {
  title: string;
  description?: string;
}

export default function PageHeading({
  title,
  description,
}: PageHeadingProps) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">
        {title}
      </h1>

      {description && (
        <p className="mt-2 text-gray-700">
          {description}
        </p>
      )}
    </header>
  );
}
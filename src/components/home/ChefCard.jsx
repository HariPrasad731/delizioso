export default function ChefCard({ image, name, role, bg }) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Card */}
      <div
        className={`w-[320px] h-[420px] rounded-[40px] overflow-hidden flex items-end justify-center ${bg}`}
      >
        <img
          src={image}
          alt={name}
          className="h-[380px] object-contain"
        />
      </div>

      {/* Name */}
      <h3 className="mt-8 text-lg font-semibold text-[#4A2E12]">
        {name}
      </h3>

      {/* Role */}
      <p className="mt-2 text-sm text-[#8B7E74]">
        {role}
      </p>
    </div>
  );
}

type InputProps = {
  label: string;
  value: string | number | undefined;
  type?: string;
  onChange: (value: string) => void;
};

export default function Input({
  label,
  value = "",
  type = "string",
  onChange,
}: InputProps) {
  return (
    <div
      style={{
        width: "fit-content",
        border: "0.1em solid black",
        borderRadius: 5,
        padding: "10px 5px",
        position: "relative",
      }}
      className="mt-4"
    >
      <span
        className={`absolute 
            ${value !== "" ? "-top-3.5 left-2 bg-neutral-50 text-neutral-950" : "top-2 left-2 text-neutral-400 italic"} 
            transition-all duration-150 ease-in font-medium `}
      >
        {label}
      </span>
      <input
        className="focus:outline-none"
        id={label}
        value={type === "number" ? +value : value}
        type={type}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

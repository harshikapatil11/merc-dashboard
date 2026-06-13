import { COLORS } from "@/constants/colors";

interface Props {
  title: string;
}

export default function SectionHeader({
  title,
}: Props) {
  return (
    <div
      className="rounded-t-xl px-5 py-3"
      style={{
        backgroundColor: COLORS.dark,
      }}
    >
      <h2 className="font-semibold text-white">
        {title}
      </h2>
    </div>
  );
}
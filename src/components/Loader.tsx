import { Spinner } from "@/components/ui/spinner";

export default function Loader() {
  return (
    <div className="flex justify-center items-center p-8">
      <Spinner className="size-12" />
    </div>
  );
}

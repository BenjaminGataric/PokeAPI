"use client";
import { Textarea } from "@/components/ui/textarea";
interface Props {
  input: string;
  onInputChange: (input: string) => void;
}

const SearchBox = ({ input, onInputChange }: Props) => {
  return (
    <div>
      <Textarea
        placeholder="Search"
        value={input}
        onChange={(event) => onInputChange(event.target.value)}
      />
    </div>
  );
};

export default SearchBox;

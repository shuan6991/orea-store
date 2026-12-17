import { aretes } from "../db/aretes";
import ArestesDetails from "./ArestesDetails";



export default function Aretes() {
  return (
    <div className="max-w-7xl mx-auto mt-10">
      <div className="grid grid-cols-5 gap-3">
        {aretes.map(are => (
          <ArestesDetails
            key={are.name}
            are={are}
          />
        ))}
      </div>
    </div>

  )
}

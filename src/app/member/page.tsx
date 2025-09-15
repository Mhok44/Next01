import Link from "next/link";
import { BUS_MEMBERS } from "../store/BusMembers";

export default function Member() {
  return (
    <ul>
      {BUS_MEMBERS.map((member, index) => (
        <li key={index}>
          <Link href={`/member/${index + 1}`}>
            {index + 1}. {member.nameTH} ({member.nameEN})
          </Link>
        </li>
      ))}
    </ul>
  );
}
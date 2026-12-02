interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Zamzam Ismail",
  location: "Garissa County, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Learn TypeScript, Git, and web development",
    "Build real-world projects",
  ],
  githubUrl: "https://github.com/zamzamabdi24",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
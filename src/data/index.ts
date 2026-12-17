import type { Profile, Project, Skill } from "@/types/type";
import profileJson from "./profile.json";
import projectsJson from "./projects.json";
import skillsJson from "./skills.json";

// Site content. Edit the JSON files to change it; project images go in
// public/projects/. JSON imports are typed loosely (plain strings), so the
// casts below pin them to the stricter types in src/types/type.ts.
export const profile = profileJson as Profile;
export const projects = projectsJson as Project[];
export const skills = skillsJson as Skill[];

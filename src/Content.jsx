import Project from "./Components/Project.jsx"

export default function Content() {
    return <>
        <content>
            <div className="links">
                <a href="/portfolio.pdf" target="_blank">Portfolio</a>
                <a href="/resume.pdf" target="_blank">Resume</a>
                <a href="https://www.github.com/slabwu" target="_blank">Github</a>
                <a href="https://www.linkedin.com/in/theodoreongsy/" target="_blank">LinkedIn</a>
            </div>
            <h3></h3>
            <div className="projects">
                <Project title="The Lounge" image="/projects/members-only.png" description="A members only forum built with React & Node.js." link="https://members-only-production-08e3.up.railway.app/posts" />
                <Project title="The Lounge" image="/projects/members-only.png" description="A members only forum built with React & Node.js." link="https://members-only-production-08e3.up.railway.app/posts" />
                <Project title="The Lounge" image="/projects/members-only.png" description="A members only forum built with React & Node.js." link="https://members-only-production-08e3.up.railway.app/posts" />
                <Project title="The Lounge" image="/projects/members-only.png" description="A members only forum built with React & Node.js." link="https://members-only-production-08e3.up.railway.app/posts" />
                <Project title="The Lounge" image="/projects/members-only.png" description="A members only forum built with React & Node.js." link="https://members-only-production-08e3.up.railway.app/posts" />
                <Project title="The Lounge" image="/projects/members-only.png" description="A members only forum built with React & Node.js." link="https://members-only-production-08e3.up.railway.app/posts" />
            </div>
        </content>
    </>
}
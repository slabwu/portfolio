export default function Project({ title = "Project Title", image = "/projects/1.png", description = "A description of the project.", link = "#" }) {
    return <a className="project" href={ link } target="_blank">
        <h4>{ title }</h4>
        <img src={ image } width="300" />
        <p>{ description }</p>
    </a>
}
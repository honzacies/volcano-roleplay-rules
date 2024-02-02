import React from "react"

export class SectionImage extends React.Component {
    constructor(props) {
        super(props);

        this.state = { src: props.src }
    }

    render() {
        return (
            <div className="d7hOt">
                <img src={this.state.src} draggable="false" alt="Obrázek sekce"/>
            </div>
        )
    }
}

export class SectionTitle extends React.Component {
    constructor(props) {
        super(props);

        this.state = { emoji: props.emoji, name: props.name }
    }

    render() {
        return (
            <div className="qpCNl" id="title">
                <h1 className="i2r6l u4SB5">{this.props.emoji}</h1>
                <h1>{this.props.name}</h1>
            </div>
        )
    }
}

export class SectionUnderTitle extends React.Component {
    constructor(props) {
        super(props);

        this.state = { title: props.title }
    }

    render() {
        return (
            <div className="B8737">
                <h2>{this.props.title}</h2>
            </div>
        )
    }
}

export class SectionContentList extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            divs: []
        }
        this.onClick = this.onClick.bind(this)
    }

    onClick(e) {
        console.log(e.target.getAttribute("goesto"))
        document.getElementById(e.target.getAttribute("goesto")).scrollIntoView({ behavior: "smooth" })
    }

    componentDidMount() {
        this.getDivs()
    }

    getDivs() {
        let divArray = []
        document.querySelectorAll("div[id]").forEach(element => {
            if(element.id === "title") return
            element.title = document.querySelector(`#${element.id} > div > h2`).innerHTML
            divArray.push(element)
        })
        this.setState({ divs: divArray })
    }

    render() {
        return (
            <div>
                <h1>ON THIS PAGE</h1>
                {this.state.divs.map((div, index) => (
                        <div className="sGpzh" key={index} onClick={this.onClick} goesto={div.id}>
                            <p>{div.title}</p>
                        </div>
                    )
                )}
            </div>
        )
    }
}
import React from "react";

export class SidebarOption extends React.Component {
    constructor(props) {
        super(props);

        this.state = { emoji: props.emoji, name: props.name, href: props.href, selected: props.selected }
        this.onclick = this.onClick.bind(this)
    }

    onClick(e) {
        if(e.target.getAttribute("selected")) {
            e.preventDefault()
            document.querySelector("#title").scrollIntoView({
                behavior: 'smooth'
            });
        } else {
            e.preventDefault()
            location.href = e.target.getAttribute("href")
        }
    }

    render() {
        return (
            <div>
                <div className={this.state.selected ? "hirX9 EfGhA" : "hirX9"}>
                    <a href={this.props.href} selected={this.state.selected} onClick={this.onclick}>
                        <h1 className="i2r6l">{this.state.emoji}</h1>
                        <h1 className="MftH7">{this.state.name}</h1>
                    </a>
                </div>
                <div className="xd">

                </div>
            </div>
        )
    }
}
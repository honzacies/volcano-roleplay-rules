import React from "react"

export class MobileMenu extends React.Component {
    constructor(props) {
        super(props);

        this.state = { src: props.src }
        this.onClick = this.mobileMenuOnClick.bind(this)
    }

    mobileMenuOnClick(e) {
        if(!document.querySelector("body > div > div.GLHBR").classList.contains("FbD5s")) {
            document.querySelector("body > div > div.GLHBR").classList.add("FbD5s")
        } else {
            document.querySelector("body > div > div.GLHBR").classList.remove("FbD5s")
        }
    }

    render() {
        return (
            <div className="rAvh3" onClick={this.onClick}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round"
                     strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"
                     preserveAspectRatio="xMidYMid meet" data-rnwibutton-37p410-hover-focus="true"
                     data-rnwi-handle="nearest"
                     className="align-middle"
                     data-darkreader-inline-stroke="">
                    <path d="M3 12h18M3 6h18M3 18h18"></path>
                </svg>
            </div>
    )
    }
}
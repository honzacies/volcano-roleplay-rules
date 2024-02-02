import React from "react"

export class Info extends React.Component {
    constructor(props) {
        super(props);

        this.props = props;
    }

    render() {
        return (
            <div className="PAgiz">
                <div className="cCXtM">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"
                         preserveAspectRatio="xMidYMid meet" className="align-middle">
                        <g className="M2AQs" clipPath="url(#InfoCircle_svg__a)">
                            <path fillRule="evenodd"
                                  d="M8 1.6a6.4 6.4 0 1 0 0 12.8A6.4 6.4 0 0 0 8 1.6ZM.4 8a7.6 7.6 0 1 1 15.2 0A7.6 7.6 0 0 1 .4 8Z"
                                  clipRule="evenodd"></path>
                            <path fillRule="evenodd"
                                  d="M5.4 7a.6.6 0 0 1 .6-.6h2a.6.6 0 0 1 .6.6v3.9H10a.6.6 0 0 1 0 1.2H6a.6.6 0 1 1 0-1.2h1.4V7.6H6a.6.6 0 0 1-.6-.6Z"
                                  clipRule="evenodd"></path>
                            <path d="M8 3.6a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z"></path>
                        </g>
                        <defs>
                            <clipPath id="InfoCircle_svg__a">
                                <path fill="#fff" d="M0 0h16v16H0z"></path>
                            </clipPath>
                        </defs>
                    </svg>
                    <p>{this.props.info}</p>
                </div>
                <ul className="ThxF4">
                    {this.props.list !== undefined ? this.props.list.map((item) => {
                        return (<li>{item}</li>)
                    }) : ""}
                </ul>
            </div>
        )
    }
}

export class Restricted extends React.Component {
    constructor(props) {
        super(props);

        this.props = props;
    }

    render() {
        return (
            <div className="i7YXg">
                <div className="cCXtM">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"
                        preserveAspectRatio="xMidYMid meet" className="align-middle">
                    <g className="F5Bxd" clipPath="url(#Alert_svg__a)">
                        <path fillRule="evenodd"
                              d="M5.47 2.387a2.895 2.895 0 0 1 5.06 0l4.679 8.272c1.107 1.958-.267 4.441-2.53 4.441H3.32c-2.263 0-3.637-2.483-2.53-4.44l4.68-8.273Zm4.015.591a1.695 1.695 0 0 0-2.97 0l-4.68 8.272c-.674 1.194.182 2.65 1.486 2.65h9.358c1.304 0 2.16-1.456 1.485-2.65L9.485 2.978Z"
                              clipRule="evenodd"></path>
                        <path
                            d="M8 12.95a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8ZM7.25 4.79c0-.27.187-.49.417-.49h.666c.23 0 .417.22.417.49v2.247c0 .462.049 1.05-.043 1.499L8.5 9.55c-.103.681-.898.68-1 0l-.207-1.014c-.091-.45-.043-1.037-.043-1.5V4.79Z"></path>
                    </g>
                    <defs>
                        <clipPath id="Alert_svg__a">
                            <path fill="#fff" d="M0 0h16v16H0z"></path>
                        </clipPath>
                    </defs>
                </svg>
                <p>{this.props.info}</p>
            </div>
                <ul className="ThxF4">
                    {this.props.list !== undefined ? this.props.list.map((item, index) => {
                        return (<li key={index}>{item}</li>)
                    }) : ""}
                </ul>
            </div>
        )
    }
}
export class Warning extends React.Component {
    constructor(props) {
        super(props);

        this.props = props;
    }

    render() {
        return (
            <div className="jPXtS">
                <div className="cCXtM">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"
                         preserveAspectRatio="xMidYMid meet" className="align-middle">
                        <g className="L5dNK" clipPath="url(#Warning_svg__a)">
                            <path fillRule="evenodd"
                                  d="M8 1.6a6.4 6.4 0 1 0 0 12.8A6.4 6.4 0 0 0 8 1.6ZM.4 8a7.6 7.6 0 1 1 15.2 0A7.6 7.6 0 0 1 .4 8Z"
                                  clipRule="evenodd"></path>
                            <path
                                d="M8 12.4a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8ZM7.25 4.24c0-.27.187-.49.417-.49h.666c.23 0 .417.22.417.49v2.247c0 .462.049 1.05-.043 1.499L8.5 9c-.103.681-.898.68-1 0l-.207-1.014c-.091-.45-.043-1.037-.043-1.5V4.24Z"></path>
                        </g>
                        <defs>
                            <clipPath id="Warning_svg__a">
                                <path fill="#fff" d="M0 0h16v16H0z"></path>
                            </clipPath>
                        </defs>
                    </svg>
                    <p>{this.props.info}</p>
                </div>
                <ul className={this.props.dots === "true" ? "ThxF4" : "Ncm6Q"}>
                    {this.props.list !== undefined ? this.props.list.map((item, index) => {
                        return (<li key={index}>{item}</li>)
                    }) : ""}
                </ul>
            </div>
        )
    }
}

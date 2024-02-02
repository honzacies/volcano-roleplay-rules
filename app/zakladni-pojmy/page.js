"use client"

import {SidebarOption} from "@/app/components/Sidebar";
import {ZakladniPojmy} from "@/app/components/Content";
import {MobileMenu} from "@/app/components/Mobile";

export default function Home() {
    return (
        <div>
            <div className="kX8B2">
                <div className="eATVC">
                    <MobileMenu/>
                    <a href="/">
                        <img src="./img/logo.png" alt="volcano logo" className="Ygsm3"/>
                        <h1>PRAVIDLA</h1>
                    </a>
                </div>
            </div>
            <div className="GLHBR">
                <div className="r3E4d">
                    <SidebarOption emoji="📘" href="/zakladni-pojmy" name="ZÁKLADNÍ PRAVIDLA" selected={true}/>
                    <SidebarOption emoji="📕" href="/vseobecna-pravidla-portalu" name="VŠEOBECNÁ PRAVIDLA PORTÁLU"/>
                </div>
            </div>
            <div className="yYF1z">
                <ZakladniPojmy/>
            </div>
        </div>
    );
}

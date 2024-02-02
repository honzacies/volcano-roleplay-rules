"use client"

import {SidebarOption} from "@/app/components/Sidebar";
import {VseobecnaPravidla} from "@/app/components/Content";
import {MobileMenu} from "@/app/components/Mobile";

export default function Home() {
    return (
        <div>
            <div className="kX8B2">
                <div className="eATVC">
                    <MobileMenu/>
                    <a href="/">
                        <h1 className="i2r6l">📝</h1>
                        <h1>PRAVIDLA</h1>
                    </a>
                </div>
            </div>
            <div className="GLHBR">
                <div className="r3E4d">
                    <SidebarOption emoji="📘" href="/zakladni-pojmy" name="ZÁKLADNÍ POJMY"/>
                    <SidebarOption emoji="📕" href="/vseobecna-pravidla-portalu" name="VŠEOBECNÁ PRAVIDLA PORTÁLU"
                                   selected={true}/>
                </div>
            </div>
            <div className="yYF1z">
                <VseobecnaPravidla/>
            </div>
        </div>
    );
}

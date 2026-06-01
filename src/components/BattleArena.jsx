import { useState, useEffect } from "react";
import axios from "axios";
import FootmanCard from "./FootmanCard";

function BattleArena() {
    const [footmanA, setFootmanA] = useState(null);
    const [footmanB, setFootmanB] = useState(null);

    useEffect(() => { fetchFootmen(); }, []);

    const fetchFootmen = async () => {
        const a = await axios.get("http://localhost:8080/api/footmen/1");
        const b = await axios.get("http://localhost:8080/api/footmen/3");

        setFootmanA(a.data);
        setFootmanB(b.data);
    };

    const handleAttack = async () => {
        await axios.post("http://localhost:8080/api/footmen/attack?attackerId=1&defenderId=3");  
        fetchFootmen();
    };

    if(!footmanA || !footmanB) {
        return <p>Loading...</p>;
    }

    return (
        <div className="battle-arena">
            <FootmanCard footman={footmanA} />
            <button onClick={handleAttack}>Attack!</button>
            <FootmanCard footman={footmanB} />
        </div>
    );
}

export default BattleArena;
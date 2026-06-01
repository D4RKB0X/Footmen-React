function FootmanCard({ footman }) {
    return (
        <div className="footman-card">
            <h2>{footman.name}</h2>
            <p>Health: {footman.health}</p>
            <p>Damage: {footman.damage}</p>
            <p>Status: {footman.alive ? "Alive" : "Dead"}</p>
        </div>
    );
}

export default FootmanCard;
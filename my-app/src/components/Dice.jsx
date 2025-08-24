import "./Dice.css"


export default function Dice({faces, rollDIce, currentFace}) {

    var current = currentFace || 0

    return (
        <div className="dice_container">
                <img className="dice_face" src={faces[current]}/>
                <button className="roll_button" onClick={rollDIce}>Roll Dice</button>
        </div>
    )
}
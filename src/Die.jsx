export default function Die(props){
    const classes = props.isHeld ? "die green-die" : "die"
    return(
        <button className={classes} onClick={() => props.hold(props.id)}>
            {props.value}
        </button>
    )
}
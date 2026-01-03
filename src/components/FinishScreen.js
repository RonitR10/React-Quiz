import { useQuiz } from "../contexts/QuizContext";

function FinishScreen() {
    const {dispatch, points, maxPossiblePoints, highscore} = useQuiz();
    const percentage = (points/maxPossiblePoints) * 100;

    let emoji;
    if(percentage === 100)emoji = "🏅";
    if(percentage >=80 && percentage < 100) emoji = "🎉";
    if(percentage >=80 && percentage < 100) emoji = "😊";
    if(percentage >=80 && percentage < 100) emoji = "🤨";
    if(percentage === 0)emoji = "🤦";
    
    return (
        <>
            <p className="result">
                You scored {emoji} <strong>{points}</strong> out of {maxPossiblePoints}({Math.ceil(percentage)}%)
            </p>
            <p className="highscore">(Highscore: {highscore} points)</p>
            <button 
                className="btn btn-ui"
                onClick={()=> dispatch({type : "restart"})}
            >
                Restart test
            </button>
        </>
    )       
}

export default FinishScreen

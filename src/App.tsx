import { Button } from "@/components/ui/button"
import { useReducer } from "react";

type Props = {}

type State = {
    counter: number;
    retryType: number;
    predictedValue: string;
    message: string;
    randomValue: number;
};
type Action =
    | { type: "SET_PREDICT_VALUE", payload: string }
    | { type: "GUESS_NUMBER" }
    | { type: "RESET" };

const initialState: State = {
    randomValue: Math.floor(Math.random() * 50) + 1,
    predictedValue: "",
    counter: 0,
    message: "",
    retryType: 0,

}

function guessGameReducer(state: State, action: Action) {
    switch (action.type) {
        case "SET_PREDICT_VALUE":
            return {
                ...state,
                predictedValue: action.payload
            }
        case "GUESS_NUMBER":
            const guess = Number(state.predictedValue);
            const computer = state.randomValue;
            if (guess > 50 || guess < 1)
                return { ...state, message: "Enter a number between 1-50" }
            if (state.counter + 1 >= 10)
                return { ...initialState, randomValue: state.randomValue, retryType: state.retryType + 1, message: "You LOST!" }
            if (guess > computer)
                return { ...state, predictedValue: "", counter: state.counter + 1, message: "Enter a smaller number" }
            if (guess < computer)
                return { ...state, predictedValue: "", counter: state.counter + 1, message: "Enter a bigger number" } // predictedValue: state.predictedValue = "" farkı ne tam olarak ikisi de çalışıyor
            return { ...state, retryType: state.retryType + 1, message: "Congratulations! You WON." }

        case "RESET":
            return {
                ...initialState,
                randomValue: Math.floor(Math.random() * 50) + 1,
                message: ""
            }
        default:
            return state
    }
}



function NumberGuessGame({ }: Props) {



    const [state, dispatch] = useReducer(guessGameReducer, initialState)

    const onInputChange = ((e: any) => {
        e.preventDefault();
        dispatch({
            type: "SET_PREDICT_VALUE",
            payload: e.target.value,
        })
    })
    console.log(state.randomValue, "random number")
    console.log(state.retryType, "retry type")

    const onButtonClick = ((e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: "RESET" })

    })

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg w-80 flex flex-col items-center gap-4">
                <h1 className="text-2xl font-bold text-blue-700">Number Guess Game</h1>
                <p className="text-gray-700">Guess a number between 1-50!</p>

                <div className="bg-blue-200 w-24 h-24 flex items-center justify-center text-xl font-bold rounded-full">
                    {state.retryType > 0 ? state.randomValue : <span className="text-4xl">?</span>}
                </div>

                <input
                    type="number"
                    disabled={state.retryType > 0}
                    value={state.predictedValue}
                    onChange={onInputChange}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") dispatch({ type: "GUESS_NUMBER" });
                    }}
                    placeholder="Enter your guess"
                    className="border border-black text-black bg-white p-2 w-full rounded placeholder-black/50 focus:border-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                />


                <Button
                    className="w-full bg-blue-500 hover:bg-blue-700 text-white"
                    disabled={ // değişkende hesapla ve aşağı ver
                        !Number(state.predictedValue) ||
                        Number(state.predictedValue) > 50 ||
                        Number(state.predictedValue) < 1 ||
                        state.retryType > 0
                    }
                    onClick={() => dispatch({ type: "GUESS_NUMBER" })}
                >
                    Guess
                </Button>

                {state.retryType > 0 && (
                    <Button
                        className="w-full mt-2 bg-red-500 hover:bg-red-700 text-white"
                        onClick={onButtonClick}
                    >
                        Retry
                    </Button>
                )}

                <div className={`text-xl text-green-600 ${(state.randomValue === Number(state.predictedValue)) ? "animate-bounce" : ""}`}>
                    {state.message}
                </div>

                <p className="text-gray-500">Attempt: {state.counter} / 10</p>
            </div>
        </div >
    )
}

export default NumberGuessGame
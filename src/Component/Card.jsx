export default function Card(props) {
    return (
        <>
        <div className="w-full max-w-[390px] h-auto flex flex-col gap-3">
            <img src={props.image} alt="" />
            <h3 className="font- font-medium text-[20px]">{props.title}</h3>
            <p>{props.info}</p>
            <p>{props.date}</p>
        </div>
        
        </>
    )
}
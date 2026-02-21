const Alert=(props)=>{
    function capitalize(word){
        let lower=word.toLowerCase();
        return (lower.charAt(0).toUpperCase() + lower.slice(1))
    }
return(

    <div style={{height:'80px'}}> {/*by giving height to alert layout will not shift and next line code must be written in {}bcz of jsx */}
   {props.alert && <div class="alert alert-warning alert-dismissible fade show" role="alert">
    <b>{capitalize(props.alert.type)}</b> <strong>: {props.alert.msg}</strong>
</div>}
    </div>
)
}
export default Alert
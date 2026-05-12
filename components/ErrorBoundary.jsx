
class ErrorBoundary extends React.Component{

    constructor(prop){
        super(props);

        this.state = {
            hasError: false
        }
    }

    static getDerivedStateFromError(){
        return {
            hasError : true
        }
    }


    componentDidCatch(error, errorInfo){
        console.log(error);
    }


  render(){
     if(this.state.hasError){
        return (
            <div> Something Went Wrong</div>
        )
     }else{
        return this.props.children;
     }
  }
}



export default ErrorBoundary
import UserContext from "../utils/userContext";
import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";

class About extends Component {
  constructor(props){
   super(props);
   console.log("constructor parent")
  }

  componentDidMount() {
    console.log("parent component did mount")
  }

  render() {
    console.log("render parent")
    return (
        <div>
            <h1>about</h1>
            <div>LoggedIn User
              <UserContext.Consumer>
                {({loggedInUser}) => <h1>loggedInUser</h1>}
              </UserContext.Consumer>
            </div>
            <UserClass name={"Shubham Thorat (classes)"} location={"Karad"} />
        </div>
    );
  }
}

export default About;
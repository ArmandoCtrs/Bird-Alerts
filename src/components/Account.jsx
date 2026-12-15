function Account () {

    var loggedIn = false;
    var auth_link;

    if (loggedIn) {
        auth_link = <a href="/logout">Log out</a>;
    } else {
        auth_link = <a href="/login">Log in</a>;
    }
    
    return (
        <>
            { auth_link }
        </>
    )
}

export default Account
import '../style/home.css';
import shop from '../images/shopsac.png';
import shopcart from '../images/shopcart.png';
import web from '../images/websiteimg.png';
import star from '../images/star.png';
export default function Home(){
    localStorage.setItem("nav","show")
    return(
        <div className="home">
            <div id='img1'>
                <img  src={shop}/>
            </div>
            <div id='img2'>
                <img  src={shopcart}/>
                <img src={star} id='st1' />
                <img src={star} id='st2' />
                <img src={star} id='st3' />
            </div>
            
            <div className='main'>
                <h1 id="title">Make Your Own Commerciel Website With Website Maker</h1>
                <a id="start_butt" href='/login' style={{textDecoration:"none",}}>Start Now</a>
            </div>
        </div>
    );
}
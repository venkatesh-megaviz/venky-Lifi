import { Box, Button, Typography, useTheme} from "@mui/material";
import { useMainStyles } from "../Styles/HomeStyle"
import LIFIgif from '../assets/Logo1 GIF.gif'
import NotifymeEmail from "../Utilities/NotifymeEmail";
import { useCanonical } from '../hooks/useCanonical';
import PlayIcon from "../assets/Play_Icon.png";
import AvatorIcon from "../assets/Avatar_Icon.png";
import COIN from "../assets/COIN.png";
import LoginIcon from "../assets/Login_Icon.png";
import horizontalLine from "../assets/horizontal line.png";
import dashrAnimation from "../assets/Dashr.json";
import Lottie from "lottie-react";
import RegisterNowIcon from "../assets/register now.png";
import ButtonImage from "../assets/button.png";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store/store";
import { setLoginOpen } from "../redux/reducers/auth";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import RegistrationForm from "./RegistrationForm";


type IProps = {
  classes: {
    [type: string]: string;
  };
};

const Home = () => {
  useCanonical('https://www.awwnetworking.com/about');
  const location = useLocation();
  const theme = useTheme();
  const{classes}:IProps=useMainStyles({pathname:location.pathname})
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data } = useSelector((state: RootState) => state.auth);
  const token = localStorage.getItem('token') || '';
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [isRegistered, setIsRegistered] = useState(localStorage.getItem('isRegistered') === 'true');

  useEffect(() => {
    // Update registration status when component mounts or when registration modal closes
    setIsRegistered(localStorage.getItem('isRegistered') === 'true');
  }, [registrationOpen]);

  const handleAction = (action:'play'|'avatar'|'login')=>{
    if(!token){
      dispatch(setLoginOpen(true));
      return;
    }
    if(action==='play'){
      navigate('/play');
    }else if(action==='avatar'){
      navigate('/avatar');
    }else{
      navigate('/login');
    }
  }
  
  
return (
       <Box className={classes.homeStyleContainer}>
        <Button  className={classes.ourProductButton}>
          OUR PRODUCTS
        </Button>
         <Box component="img" src={LIFIgif} alt='LIFI gif' className={classes.BigLifiLogogif}/> 
          <NotifymeEmail />
          <Box className={classes.topActionsRow}>
            <Button
              variant="contained"
              className={classes.actionButton}
              startIcon={<Box component="img" src={PlayIcon} alt="Play" className={classes.actionIcon} />}
              onClick={()=>handleAction('play')}
              sx={{ 
                backgroundColor: 'transparent !important', 
                background: 'linear-gradient(135deg, rgba(21, 96, 130, 0.8) 0%, rgba(11, 40, 54, 0.8) 100%) !important',
                boxShadow: 'none !important',
                '&.MuiButton-contained': {
                  backgroundColor: 'transparent !important',
                  boxShadow: 'none !important',
                },
                '&:hover': {
                  backgroundColor: 'transparent !important',
                  boxShadow: 'none !important',
                }
              }}
            >
              PLAY
            </Button>
            <Button
              variant="contained"
              className={`${classes.actionButton} ${classes.wideAction}`}
              startIcon={<Box component="img" src={AvatorIcon} alt="Avatar" className={classes.actionIcon} />}
              onClick={()=>handleAction('avatar')}
              sx={{ 
                backgroundColor: 'transparent !important', 
                background: 'linear-gradient(135deg, rgba(21, 96, 130, 0.8) 0%, rgba(11, 40, 54, 0.8) 100%) !important',
                boxShadow: 'none !important',
                '&.MuiButton-contained': {
                  backgroundColor: 'transparent !important',
                  boxShadow: 'none !important',
                },
                '&:hover': {
                  backgroundColor: 'transparent !important',
                  boxShadow: 'none !important',
                }
              }}
            >
              SELECT AVATAR
            </Button>
            <Box className={classes.coinWrapper}>
              <Typography className={classes.coinLabel}>LiFi COINS</Typography>
              <Box className={`${classes.actionButton} ${classes.coinPill}`}>
                <Box component="img" src={COIN} alt="LiFi Coin" className={classes.actionIcon} />
                <Typography className={classes.coinValue}>{data?.user?.coins ?? 0}</Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              className={classes.actionButton}
              startIcon={<Box component="img" src={LoginIcon} alt="Login" className={classes.actionIcon} />}
              onClick={()=>handleAction('login')}
              sx={{ 
                backgroundColor: 'transparent !important', 
                background: 'linear-gradient(135deg, rgba(21, 96, 130, 0.8) 0%, rgba(11, 40, 54, 0.8) 100%) !important',
                boxShadow: 'none !important',
                '&.MuiButton-contained': {
                  backgroundColor: 'transparent !important',
                  boxShadow: 'none !important',
                },
                '&:hover': {
                  backgroundColor: 'transparent !important',
                  boxShadow: 'none !important',
                }
              }}
            >
              LOGIN
            </Button>
          </Box>
          <Box component="img" src={horizontalLine} alt="divider" className={classes.horizontalLine} sx={{ marginBottom: '-30px !important', [theme.breakpoints.down('sm')]: { width: 'calc(100% - 16px) !important', maxWidth: '100% !important', marginLeft: '8px !important', marginRight: '8px !important' } }}/>
          <Box className={classes.dashrContainer} sx={{ marginTop: '-20px !important', marginBottom: '40px !important', backgroundColor: 'transparent !important', background: 'transparent !important', '& *': { backgroundColor: 'transparent !important' }, '& .registerNowButtonWrapper img': { background: 'inherit !important' } }}>
            <Box className={classes.dashrWrapper} sx={{ marginBottom: '0 !important', paddingBottom: '0 !important', backgroundColor: 'transparent !important', background: 'transparent !important', '& *': { backgroundColor: 'transparent !important', background: 'transparent !important' } }}>
              <Lottie 
                animationData={dashrAnimation} 
                loop 
                autoplay 
                style={{ 
                  marginBottom: 0, 
                  paddingBottom: 0, 
                  backgroundColor: 'transparent !important', 
                  background: 'transparent !important',
                  width: '100%',
                  height: 'auto'
                }} 
              />
            </Box>
            <Typography className={classes.dashReimaginedText} sx={{ marginTop: '10px !important', paddingTop: '0 !important', backgroundColor: 'transparent !important', background: 'transparent !important' }}>
              "Dash Reimagined — Coming Next"
            </Typography>
            <Box 
              className={classes.registerNowButtonWrapper}
              sx={{
                position: 'relative',
              }}
            >
              <Box
                component="img"
                src={ButtonImage}
                alt="Button Background"
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
              <Button 
                variant="contained"
                className={classes.registerNowButton}
                startIcon={!isRegistered ? <Box component="img" src={RegisterNowIcon} alt="Register" className={classes.registerNowIcon} /> : null}
                onClick={() => !isRegistered && setRegistrationOpen(true)}
                disabled={isRegistered}
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  backgroundColor: 'transparent !important',
                  '&:hover': {
                    backgroundColor: 'transparent !important',
                  },
                  '&.Mui-disabled': {
                    backgroundColor: 'transparent !important',
                    color: '#333',
                  }
                }}
              >
                {isRegistered ? 'REGISTERED' : 'REGISTER NOW'}
              </Button>
            </Box>
          </Box>
          <RegistrationForm 
            open={registrationOpen} 
            onClose={() => {
              setRegistrationOpen(false);
              // Update registration status when modal closes
              setIsRegistered(localStorage.getItem('isRegistered') === 'true');
            }} 
          />
         </Box>
  )
}

export default Home

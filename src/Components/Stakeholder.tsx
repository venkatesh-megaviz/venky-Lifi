import { Box, Button, Typography, IconButton,useMediaQuery, useTheme} from "@mui/material";
import { useAboutStyles } from "../Styles/AboutStyle";
import Big_Logo from '../assets/Big_Logo.png'
import { useMainStyles } from "../Styles/HomeStyle";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

type IProps = {
  classes: {
    [type: string]: string;
  };
};

const Stakeholder = () => {
  const{classes:AboutStyles}:IProps=useAboutStyles()
  const{classes:HomeStyles}:IProps=useMainStyles({pathname:location.pathname}) 
  
const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md')); 

const navigate = useNavigate();
useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [location.pathname])
  return (
     <Box  > 
    {isMobile && (
               <Box className={HomeStyles.backNavBar} >
            <IconButton
            onClick={() => navigate("/")}
              className={HomeStyles.backNavIcon}
              disableRipple
            >
              <ChevronLeftIcon sx={{ fontSize: 32 }} />
            </IconButton>
          </Box>  )}     
    <Box className={AboutStyles.subStyleContainer} >
      <Button variant="contained" className={HomeStyles.ourProductButton}>
          STAKEHOLDER
        </Button>
      <Box display="flex" component="img" src={Big_Logo} alt="Logo" sx={{ width: "180px" }} />
    </Box>
    <Box  sx={{height:'auto',paddingBottom:{xs:10,md:1,lg:1},mb: { xs: 6,md:1 }}}>
        <Typography className={HomeStyles.typoContent}>
         At Aww Networking Private Limited, We Believe That Real-Life Connections Create Real Impact. Founder N.V.K Has Drawn On Diverse Relationships And Networks Built Over Years Of Experience To Bring Together A Unique Group Of Individuals Who Share The Company's Vision And Passion.<br/>
        <br/> These Stakeholders Play A Crucial Role In Supporting And Shaping The Development Of Our First Application, LiFi, And Future Initiatives.
         <br/><br/>
          <strong>Layesh Hi </strong>(Data Scientist)., <strong>Mercy </strong>(M.S)., <strong>Manjula </strong>(Industrialist)., <strong>Kavitha Chanagani </strong>(Entrepreneur)., <strong>Aravind Kukkala </strong>(M.S)., <strong>Srilatha Bandi </strong>(M.Sc)., <strong>Radhika Gajawada </strong>(MBA)., <strong>Ramesh Chanagani </strong>(Industrialist)., <strong>Roza Carter </strong>(M.Tech)., <strong>Manoj Kumar Venna </strong>(Industrialist).   
         </Typography>
    </Box>
    </Box>
  )
}

export default Stakeholder
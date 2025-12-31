import { useState } from 'react';
import {
  Dialog,
  Box,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  useTheme,
} from '@mui/material';
import { useMainStyles } from '../Styles/HomeStyle';
import DashrLogo from '../assets/dashr.png';
import SubmitButtonImage from '../assets/submit.png';
import PhoneIcon from '../assets/phone.png';
import TickIcon from '../assets/tick.png';
import BackToHomeImage from '../assets/back2home.png';
import { useNavigate } from 'react-router-dom';

type RegistrationFormProps = {
  open: boolean;
  onClose: () => void;
};

const RegistrationForm = ({ open, onClose }: RegistrationFormProps) => {
  const { classes } = useMainStyles({ pathname: window.location.pathname });
  const theme = useTheme();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    organizationType: '',
    numberOfParticipants: '',
    countryCode: '+370',
    phoneNumber: '',
    email: '',
  });

  const [errors, setErrors] = useState({
    fullName: '',
    organizationType: '',
    numberOfParticipants: '',
    phoneNumber: '',
    email: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      fullName: '',
      organizationType: '',
      numberOfParticipants: '',
      phoneNumber: '',
      email: '',
    };

    // Full Name Validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must contain at least 2 characters.';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.fullName.trim())) {
      newErrors.fullName = 'Name can contain only letters and spaces.';
    }

    // Organization Type Validation
    if (!formData.organizationType || formData.organizationType === '') {
      newErrors.organizationType = 'Please select an organization type.';
    }

    // Number of Participants Validation
    if (!formData.numberOfParticipants.trim()) {
      newErrors.numberOfParticipants = 'Number of participants is required.';
    } else if (!/^\d+$/.test(formData.numberOfParticipants.trim())) {
      newErrors.numberOfParticipants = 'Please enter a valid number.';
    } else {
      const num = parseInt(formData.numberOfParticipants.trim(), 10);
      if (num < 10) {
        newErrors.numberOfParticipants = 'Minimum 10 participants are required.';
      }
    }

    // Phone Number Validation
    if (!formData.countryCode || formData.countryCode === '') {
      newErrors.phoneNumber = 'Please select a country code.';
    } else if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required.';
    } else if (!/^\d+$/.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Enter a valid phone number.';
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email ID is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Handle form submission here
      console.log('Form submitted:', formData);
      // Mark as registered in localStorage
      localStorage.setItem('isRegistered', 'true');
      setShowSuccess(true);
    }
  };

  const handleBackToHome = () => {
    setShowSuccess(false);
    onClose();
    // Reset form
    setFormData({
      fullName: '',
      organizationType: '',
      numberOfParticipants: '',
      countryCode: '+370',
      phoneNumber: '',
      email: '',
    });
    setErrors({
      fullName: '',
      organizationType: '',
      numberOfParticipants: '',
      phoneNumber: '',
      email: '',
    });
    // Navigate to home page
    navigate('/');
  };

  return (
    <>
    <Dialog
      open={open && !showSuccess}
      onClose={onClose}
      scroll="body"
        PaperProps={{
        sx: {
          borderRadius: '16px',
          padding: '20px 32px 12px 32px',
          maxWidth: '700px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 4px 25px rgba(0,0,0,0.25)',
          margin: '50px auto 20px auto',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          [theme.breakpoints.down('sm')]: {
            width: 'calc(100% - 32px)',
            maxWidth: 'calc(100% - 32px)',
            margin: '180px 88px 20px 16px',
            padding: '16px 20px 12px 20px',
          },
        },
      }}
      sx={{
        '& .MuiDialog-container': {
          overflow: 'hidden',
        },
        '& .MuiDialog-paper': {
          overflow: 'hidden',
        },
        '& .MuiDialog-paperScrollBody': {
          overflow: 'hidden',
        },
      }}
    >
      <Box className={classes.registrationFormContainer}>
        {/* Logo */}
        <Box className={classes.registrationLogoContainer}>
          <Box component="img" src={DashrLogo} alt="DASHR Logo" className={classes.registrationLogo} />
        </Box>

        {/* Title */}
        <Typography className={classes.registrationTitle}>
          Registration Form
        </Typography>

        {/* Form Fields */}
        <Box className={classes.registrationFormFields}>
          {/* Full Name */}
          <Box sx={{ marginBottom: '12px' }}>
            <Typography className={classes.registrationFieldLabel}>Full Name</Typography>
            <TextField
              fullWidth
              placeholder="Enter your name"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className={classes.registrationTextField}
              error={!!errors.fullName}
            />
            {errors.fullName && (
              <Typography className={classes.registrationErrorText}>{errors.fullName}</Typography>
            )}
          </Box>

          {/* Organization Type */}
          <Box sx={{ marginBottom: '12px' }}>
            <Typography className={classes.registrationFieldLabel}>Organization Type</Typography>
            <FormControl fullWidth error={!!errors.organizationType}>
              <Select
                value={formData.organizationType}
                onChange={(e) => handleChange('organizationType', e.target.value)}
                displayEmpty
                className={classes.registrationSelect}
                renderValue={(value) => value || 'Select'}
              >
                <MenuItem value="company">Company</MenuItem>
                <MenuItem value="individual">Individual</MenuItem>
                <MenuItem value="ngo">NGO</MenuItem>
                <MenuItem value="government">Government</MenuItem>
              </Select>
            </FormControl>
            {errors.organizationType && (
              <Typography className={classes.registrationErrorText}>{errors.organizationType}</Typography>
            )}
          </Box>

          {/* Number of Participants */}
          <Box sx={{ marginBottom: '12px' }}>
            <Typography className={classes.registrationFieldLabel}>Number of Participants</Typography>
            <TextField
              fullWidth
              placeholder="Enter number (Minimum 10 participants required)"
              type="text"
              value={formData.numberOfParticipants}
              onChange={(e) => {
                // Only allow digits
                const value = e.target.value.replace(/\D/g, '');
                handleChange('numberOfParticipants', value);
              }}
              className={classes.registrationTextField}
              error={!!errors.numberOfParticipants}
            />
            {errors.numberOfParticipants && (
              <Typography className={classes.registrationErrorText}>{errors.numberOfParticipants}</Typography>
            )}
          </Box>

          {/* Phone Number */}
          <Box sx={{ marginBottom: '12px' }}>
            <Typography className={classes.registrationFieldLabel}>Phone number</Typography>
            <Box 
              sx={{ 
                display: 'flex', 
                gap: '8px', 
                alignItems: 'flex-start',
                flexDirection: { xs: 'column', sm: 'row' },
                width: '100%',
                [theme.breakpoints.down('sm')]: {
                  flexDirection: 'column',
                  '& > *': {
                    width: '100% !important',
                    minWidth: '100% !important',
                  }
                }
              }}
            >
              <FormControl 
                sx={{ 
                  minWidth: { xs: '100%', sm: '140px' },
                  width: { xs: '100%', sm: 'auto' }
                }} 
                error={!!errors.phoneNumber && !formData.countryCode}
              >
                <Select
                  value={formData.countryCode}
                  onChange={(e) => handleChange('countryCode', e.target.value)}
                  className={classes.registrationPhoneSelect}
                  renderValue={(value) => (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Box component="img" src={PhoneIcon} alt="Flag" sx={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                      <Typography sx={{ fontFamily: 'Nunito', fontSize: '13px' }}>{value}</Typography>
                    </Box>
                  )}
                >
                  <MenuItem value="+370">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Box component="img" src={PhoneIcon} alt="Flag" sx={{ width: '18px', height: '18px' }} />
                      <Typography sx={{ fontFamily: 'Nunito', fontSize: '13px' }}>+370</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value="+1">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Box component="img" src={PhoneIcon} alt="Flag" sx={{ width: '18px', height: '18px' }} />
                      <Typography sx={{ fontFamily: 'Nunito', fontSize: '13px' }}>+1</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value="+91">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Box component="img" src={PhoneIcon} alt="Flag" sx={{ width: '18px', height: '18px' }} />
                      <Typography sx={{ fontFamily: 'Nunito', fontSize: '13px' }}>+91</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value="+44">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Box component="img" src={PhoneIcon} alt="Flag" sx={{ width: '18px', height: '18px' }} />
                      <Typography sx={{ fontFamily: 'Nunito', fontSize: '13px' }}>+44</Typography>
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ flex: { xs: 'none', sm: 1 }, width: { xs: '100%', sm: 'auto' } }}>
                <TextField
                  fullWidth
                  placeholder="Phone number"
                  type="text"
                  value={formData.phoneNumber}
                  onChange={(e) => {
                    // Only allow digits
                    const value = e.target.value.replace(/\D/g, '');
                    handleChange('phoneNumber', value);
                  }}
                  className={classes.registrationTextField}
                  error={!!errors.phoneNumber}
                />
              </Box>
            </Box>
            {errors.phoneNumber && (
              <Typography className={classes.registrationErrorText}>{errors.phoneNumber}</Typography>
            )}
          </Box>

          {/* Email */}
          <Box sx={{ marginBottom: '12px' }}>
            <Typography className={classes.registrationFieldLabel}>Email ID</Typography>
            <TextField
              fullWidth
              placeholder="Enter email address"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={classes.registrationTextField}
              error={!!errors.email}
            />
            {errors.email && (
              <Typography className={classes.registrationErrorText}>{errors.email}</Typography>
            )}
          </Box>
        </Box>

        {/* Submit Button */}
        <Box
          onClick={handleSubmit}
          className={classes.registrationSubmitButton}
          sx={{
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box 
            component="img" 
            src={SubmitButtonImage} 
            alt="Submit" 
            sx={{
              width: '110px',
              height: '32px',
            }}
          />
        </Box>
      </Box>
    </Dialog>

    {/* Success Modal */}
    <Dialog
      open={open && showSuccess}
      onClose={handleBackToHome}
      PaperProps={{
        sx: {
          borderRadius: '16px',
          padding: '40px 32px',
          maxWidth: '500px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 4px 25px rgba(0,0,0,0.25)',
          [theme.breakpoints.down('sm')]: {
            width: 'calc(100% - 32px)',
            maxWidth: 'calc(100% - 32px)',
            margin: '20px 16px',
            padding: '32px 20px',
          },
        },
      }}
    >
      <Box className={classes.successModalContainer}>
        {/* Success Icon */}
        <Box className={classes.successIconContainer}>
          <Box component="img" src={TickIcon} alt="Success" className={classes.successIcon} />
        </Box>

        {/* Success Title */}
        <Typography className={classes.successTitle}>
          Submission Successful
        </Typography>

        {/* Success Message */}
        <Typography className={classes.successMessage}>
          Your response has been successfully received
        </Typography>

        {/* Back to Home Button */}
        <Box
          onClick={handleBackToHome}
          className={classes.backToHomeButton}
          sx={{
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '24px',
          }}
        >
          <Box 
            component="img" 
            src={BackToHomeImage} 
            alt="Back to Home" 
            sx={{
              width: '100%',
              height: 'auto',
              maxWidth: '200px',
            }}
          />
        </Box>
      </Box>
    </Dialog>
    </>
  );
};

export default RegistrationForm;

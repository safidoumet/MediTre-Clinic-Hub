import { doctors } from '../../data/doctors';
import { DoctorsContainer, DoctorsTitle, DoctorGrid, DoctorCard, DoctorImage, DoctorInfo, DoctorName, DoctorSpec, DoctorRating } from './DoctorsStyles';

const Doctors = () => {
  return (
    <DoctorsContainer id="doctors">
      <div className="container">
        <DoctorsTitle className="text-center mb-5">
          <h2>Our Expert Doctors</h2>
          <p>Meet our team of highly qualified medical professionals</p>
        </DoctorsTitle>
        <DoctorGrid>
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id}>
              <DoctorImage>
                <img src={doctor.image} alt={doctor.name} />
              </DoctorImage>
              <DoctorInfo>
                <DoctorName>{doctor.name}</DoctorName>
                <DoctorSpec>{doctor.specialty}</DoctorSpec>
                <DoctorRating>⭐ {doctor.rating} • {doctor.experience} experience</DoctorRating>
                <p>{doctor.description}</p>
              </DoctorInfo>
            </DoctorCard>
          ))}
        </DoctorGrid>
      </div>
    </DoctorsContainer>
  );
};

export default Doctors;


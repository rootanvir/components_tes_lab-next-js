import React, { FC } from 'react';
import CourseCard from './components/CourseCard';
import PdfCard from './components/PdfCard';
import './globals.css';
import LoadingPage from './loading/page';

interface Props {

}

const Home: FC<Props> = ({ }) => {
  return (
    <div className='flex flex-row items-center justify-center gap-10 m-10'>
      <CourseCard
        title="Full Stack Development Live Batch"
        teacher="Maliha Tanjum"
        startDate={"Nov 1,2025"}
        price={15000}
        length={60}
        img="images/coding.jpg"
        category="Programming"
        isLive={true}
        level='Beginner'
        seatsLeft={3}
        enrolled={89}
        rating={4.7}
      />
      <PdfCard
        isFree={true}
        title="Complete Python Programming Notes"
        description="Comprehensive notes covering Python basics to advanced concepts with code"
        author="MQ Rahman"
        downloads={1250}
        pdf="pdf/sample.pdf"
      />
    </div>
  );
};

export default Home;
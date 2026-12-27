import type { Review } from '@/types/portfolio';
import Carousel from '../shared/carousel';
import SectionTitle from '../shared/section-title';
import ReviewCard from '../shared/review-card';

type Props = {
  reviews: Review[];
};

const Reviews = ({ reviews }: Props) => {
  return (
    <section
      id="reviews"
      className="page-gutter py-12 lg:py-16 border-b border-line/80 scroll-mt-20"
    >
      <SectionTitle title="Client Reviews" subtitle="Testimonials" />

      <Carousel label="Client reviews">
        {reviews.map((review) => (
          <ReviewCard key={`${review.name}-${review.role}`} review={review} />
        ))}
      </Carousel>
    </section>
  );
};

export default Reviews;

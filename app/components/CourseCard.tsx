"use client"
import React, { FC } from 'react';
import { Calendar, Clock, Users, Star, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Props {
  title: string;
  teacher: string;
  startDate: string;   
  price: number;
  length: number;      
  img: string;
  category: string;
  seatsLeft: number;
  enrolled: number;
  rating: number;
  isLive?: boolean;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
}

const CourseCard: FC<Props> = ({
  title,
  teacher,
  startDate,
  price,
  length,
  img,
  category,
  seatsLeft,
  enrolled,
  rating,
  isLive = false,
  level,
}) => {
  const formatPrice = (v: number) => `৳${v.toLocaleString('en-BD')}`;
  const router = useRouter();

  return (
    <div className="flex flex-col max-w-sm bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
      {/* Image */}
      <div className="relative ">
        <img src={img} alt={title} className="w-full h-48 object-cover " />

        {/* Live , Level  */}
        <div className="absolute top-2 left-2 flex gap-1">
          {isLive && (
            <span className="px-2 py-0.5 text-xs font-medium text-white bg-red-500 rounded">
              Live
            </span>
          )}
          {level && (
            <span className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-200 rounded">
              {level}
            </span>
          )}
        </div>

        {/* Seats Left */}
        {seatsLeft > 0 && (
          <div className="absolute bottom-2 right-2">
            <span className="px-3 py-1 text-xs font-bold text-white bg-orange-500 rounded shadow-md">
              {seatsLeft} {seatsLeft === 1 ? 'Seat' : 'Seats'} Left
            </span>
          </div>
        )}
      </div>

      {/* Category */}
      <div className="px-4 pt-3">
        <span className="inline-block px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100  border border-gray-400 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4 flex-1">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {title}
        </h3>

        {/* Teacher */}
        <div className="flex items-center gap-2 text-gray-600">
          <User className="w-5 h-5" />
          <span className="font-medium">{teacher}</span>
        </div>

        {/* Rating, Enrolled, Duration */}
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-5 h-5" />
            <span>{enrolled} enrolled</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-5 h-5" />
            <span>{length} weeks</span>
          </div>
        </div>

        {/* Start Date */}
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-5 h-5 text-orange-500" />
          <span>Starts: {startDate}</span>
        </div>
        {/* Line */}
        <hr className="border-gray-200" />

        {/* Price , Enroll Button */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-gray-900">
            {formatPrice(price)}
          </span>
          <button className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition cursor-pointer" onClick={() => router.push('/loading')}>
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
import React, { useState } from "react";
import Filter from "./Filter";
import SearchResult from "./SearchResult";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetSearchCourseQuery } from "@/Features/api/courseApi";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

  const { data, isLoading } = useGetSearchCourseQuery({
    searchQuery: query,
    categories: selectedCategories,
    levels: selectedLevels,
    sortByPrice
  });

  const isEmpty = !isLoading && data?.courses.length === 0;

  const handleFilterChange = (categories, levels, price) => {
    setSelectedCategories(categories);
    setSelectedLevels(levels);
    setSortByPrice(price);
    refetch();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
      {/* Search Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
            <Search className="h-6 w-6 text-blue-600 dark:text-blue-300" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              Search Results for "{query}"
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {data?.courses.length || 0} courses found
            </p>
          </div>
        </div>
        
        {/* Active filters */}
        {(selectedCategories.length > 0 || selectedLevels.length > 0) && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedCategories.map(category => (
              <Badge key={category} variant="secondary">
                {category}
              </Badge>
            ))}
            {selectedLevels.map(level => (
              <Badge key={level} className="bg-blue-500 hover:bg-blue-600 text-white dark:bg-blue-600 dark:hover:bg-blue-700">
                {level}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="md:w-72">
          <Filter handleFilterChange={handleFilterChange} />
        </div>

        {/* Results Section */}
        <div className="flex-1">
          {isLoading ? (
            <div className="space-y-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <CourseSkeleton key={idx} />
              ))}
            </div>
          ) : isEmpty ? (
            <CourseNotFound query={query} />
          ) : (
            <div className="grid gap-6">
              {data?.courses?.map((course) => (
                <SearchResult key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CourseNotFound = ({ query }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] bg-gray-50 dark:bg-gray-900/50 rounded-xl p-8 text-center border border-gray-200 dark:border-gray-800">
      <div className="bg-red-100 dark:bg-red-900/20 p-4 rounded-full mb-4">
        <AlertCircle className="h-10 w-10 text-red-500 dark:text-red-400" />
      </div>
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
        No courses found for "{query}"
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        Try adjusting your search or filters to find what you're looking for.
      </p>
      <Link to="/courses">
        <Button className="gap-2">
          <Search className="h-4 w-4" />
          Browse All Courses
        </Button>
      </Link>
    </div>
  );
};

const CourseSkeleton = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900/50">
      <Skeleton className="h-48 w-full md:w-56 rounded-lg" />
      <div className="flex-1 space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-3/4 rounded" />
          <Skeleton className="h-5 w-1/2 rounded" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="flex items-center justify-between mt-4">
          <Skeleton className="h-6 w-24 rounded-md" />
          <Skeleton className="h-10 w-28 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
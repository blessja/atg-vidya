import { useState, useEffect } from "react";
import axiosInstance from "../axios";
import { UseGetHomepageResponse } from "@/types/homepage.types";
import { CourseType } from "@/types/course.types";

export const useGetHomepage = (): UseGetHomepageResponse => {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1)
  const [courses, setCourses] = useState<CourseType[]>([])
  const [reachedEnd, setReachedEnd] = useState<boolean>(false)
  const getCourses = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/courses?page=${page}&page_size=5`);
      setCourses(prev => ([...prev, ...response.data.data.courses]));
      // console.log('[response]', response.data.data.courses);
      if(response.data.data.pagination.total_pages === page){
        setReachedEnd(true)
      }
      return { res: response.data.data.courses, err: null };
    } catch (error) {
      console.log("[home-error]", error);
      return { res: null, err: error };
    } finally {
      setLoading(false);
    }
  };

  const incrementPage = () => {
    setPage(p => p+1)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    getCourses();
  }, [page]);

  return { loading, courses, incrementPage, reachedEnd };
};

export const useGetFaqs = () => {
  const [loading, setLoading] = useState(true);
  const [faqs, setFaqs] = useState([]);

  const getFaqs = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/faqs?active_only=true`);
      if (response.data?.data?.faqs) {
        setFaqs(response.data?.data?.faqs);
      }
      return { res: response, err: null };
    } catch (error) {
      return { res: null, err: error };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFaqs();
  }, []);

  return { loading, faqs };
};

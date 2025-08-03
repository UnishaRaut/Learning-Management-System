import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { useEditLectureMutation, useGetLectureByIdQuery, useRemoveLectureMutation } from "@/Features/api/instructorCourseApi";
import { Label } from "@radix-ui/react-dropdown-menu";
import axios from "axios";
import { Loader2, UploadCloud, Video, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const MEDIA_API = "http://localhost:3000/api/v1/media";

const LectureTab = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isFree, setIsFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isEdited, setIsEdited] = useState(false);
  const params = useParams();
  const { courseId, lectureId } = params;

  const { data: lectureData } = useGetLectureByIdQuery(lectureId);
  const lecture = lectureData?.lecture;

  useEffect(() => {
    if (lecture) {
      setLectureTitle(lecture.lectureTitle);
      setUploadVideoInfo(lecture.videoInfo);
      setIsFree(lecture.isPreviewFree);
    }
  }, [lecture]);

  const [editLecture, { data, isLoading, error, isSuccess }] = useEditLectureMutation();
  const [removeLecture, { data: removeData, isLoading: removeLoading, isSuccess: removeSuccess }] = useRemoveLectureMutation();

  const fileChangeHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    setMediaProgress(true);

    try {
      const res = await axios.post(`${MEDIA_API}/upload-video`, formData, {
        onUploadProgress: ({ loaded, total }) => {
          setUploadProgress(Math.round((loaded * 100) / total));
        },
      });

      const videoData = res?.data?.data;

      if (res?.data?.success && videoData?.url) {
        setUploadVideoInfo({
          videoUrl: videoData.url,
          publicId: videoData.public_id,
        });
        setIsEdited(true);
        toast.success(res.data.message || "Video uploaded successfully");
      } else {
        toast.error("Video upload failed. Invalid response.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Video upload failed.");
    } finally {
      setMediaProgress(false);
    }
  };

  const editLectureHandler = async () => {
    await editLecture({
      lectureTitle,
      videoInfo: uploadVideoInfo,
      isPreviewFree: isFree,
      courseId,
      lectureId,
    });
    setIsEdited(false);
  };

  const removeLectureHandler = async () => {
    await removeLecture({ lectureId });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Lecture updated successfully");
    }
    if (error) {
      toast.error(error?.data?.message || "Update failed");
    }
  }, [isSuccess, error]);

  useEffect(() => {
    if (removeSuccess) {
      toast.success(removeData?.message || "Lecture removed successfully");
    }
  }, [removeSuccess]);

  // Track changes to enable save button
  useEffect(() => {
    if (lecture) {
      const titleChanged = lectureTitle !== lecture.lectureTitle;
      const freeChanged = isFree !== lecture.isPreviewFree;
      setIsEdited(titleChanged || freeChanged);
    }
  }, [lectureTitle, isFree, lecture]);

  return (
    <Card className="border-0 shadow-lg rounded-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-800">Edit Lecture</CardTitle>
            <CardDescription className="text-indigo-600">
              Update your lecture content and settings
            </CardDescription>
          </div>
          <Button 
            variant="destructive" 
            onClick={removeLectureHandler}
            disabled={removeLoading}
            className="gap-2 hover:shadow-md transition-all"
          >
            {removeLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            Remove Lecture
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Title Section */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Lecture Title</Label>
          <Input
            value={lectureTitle}
            onChange={(e) => {
              setLectureTitle(e.target.value);
              setIsEdited(true);
            }}
            type="text"
            placeholder="Ex. Introduction to Python"
            className="py-2 px-4 border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 rounded-lg"
          />
        </div>

        {/* Video Upload Section */}
        <div className="space-y-4">
          <Label className="text-sm font-medium text-gray-700 flex items-center gap-1">
            <Video size={16} />
            Video Content
          </Label>
          
          <div className="flex items-center gap-4">
            <label className="flex flex-col items-center justify-center w-full max-w-xs p-6 border-2 border-dashed border-indigo-200 rounded-lg bg-indigo-50 hover:bg-indigo-100 cursor-pointer transition-colors duration-200">
              <UploadCloud size={24} className="text-indigo-600 mb-2" />
              <span className="text-sm font-medium text-indigo-700">
                {uploadVideoInfo ? "Replace video" : "Upload video"}
              </span>
              <span className="text-xs text-gray-500">MP4, WebM up to 100MB</span>
              <input 
                type="file" 
                accept="video/*" 
                onChange={fileChangeHandler}
                className="hidden"
              />
            </label>
            
            {uploadVideoInfo?.videoUrl && (
              <div className="flex-1 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-700 flex items-center gap-2">
                  <Video size={16} />
                  {mediaProgress ? "Uploading new video..." : "Current video"}
                </p>
                <p className="text-xs text-green-600 mt-1 truncate">
                  {uploadVideoInfo.videoUrl.split('/').pop()}
                </p>
              </div>
            )}
          </div>
          
          {mediaProgress && (
            <div className="space-y-2">
              <Progress 
                value={uploadProgress} 
                className="h-2 bg-indigo-100 [&>div]:bg-gradient-to-r from-indigo-500 to-purple-500"
              />
              <p className="text-sm text-gray-600">
                Uploading: <span className="font-medium">{uploadProgress}%</span>
              </p>
            </div>
          )}
        </div>

        {/* Free Preview Toggle */}
        <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <Switch 
            checked={isFree} 
            onCheckedChange={(checked) => {
              setIsFree(checked);
              setIsEdited(true);
            }}
            id="free-preview" 
            className="data-[state=checked]:bg-indigo-600 data-[state=unchecked]:bg-gray-300"
          />
          <div>
            <Label htmlFor="free-preview" className="text-sm font-medium text-gray-700">
              Free Preview
            </Label>
            <p className="text-xs text-gray-500">
              Allow students to watch this lecture without enrollment
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <Button 
            variant="outline" 
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button 
            onClick={editLectureHandler}
            disabled={isLoading || (!isEdited && !mediaProgress)}
            className={`bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all ${
              (!isEdited && !mediaProgress) ? 'opacity-70' : ''
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Update Lecture"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default LectureTab;
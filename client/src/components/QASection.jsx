import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  useGetQuestionsQuery,
  useCreateQuestionMutation,
  useCreateAnswerMutation,
  useLikeQuestionMutation,
  useLikeAnswerMutation,
} from "@/Features/api/qaApi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ThumbsUp, Reply, Send, X, HelpCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const QASection = () => {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const { user } = useSelector((state) => state.auth);

  const { data: questions = [], isLoading, isError } = useGetQuestionsQuery();
  const [createQuestion] = useCreateQuestionMutation();
  const [createAnswer] = useCreateAnswerMutation();
  const [likeQuestion] = useLikeQuestionMutation();
  const [likeAnswer] = useLikeAnswerMutation();

  const handleAsk = async () => {
    if (!question.trim()) return;
    try {
      await createQuestion(question);
      setQuestion("");
    } catch (error) {
      console.error("Failed to post question:", error);
    }
  };

  const handleReply = async (questionId) => {
    if (!reply.trim()) return;
    try {
      await createAnswer({ questionId, answerText: reply });
      setReply("");
      setReplyTo(null);
    } catch (error) {
      console.error("Failed to post answer:", error);
    }
  };

  const handleLikeQuestion = async (questionId) => {
    try {
      await likeQuestion(questionId);
    } catch (error) {
      console.error("Failed to like question:", error);
    }
  };

  const handleLikeAnswer = async (answerId) => {
    try {
      await likeAnswer(answerId);
    } catch (error) {
      console.error("Failed to like answer:", error);
    }
  };

  if (isLoading) return <LoadingSkeleton />;
  if (isError) return <ErrorState />;

  return (
    <div className="py-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex flex-col items-center justify-center">
            <HelpCircle className="h-16 w-16 text-blue-600 mb-4" />
            <h1 className="text-4xl font-bold">
              <span className="text-black dark:text-white">Have any</span>{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                questions?
              </span>
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Ask our community and get answers quickly
            </p>
          </div>
        </div>

        {/* Ask Input */}
        {user?.role === "student" && (
          <Card className="mb-6 border-indigo-100 bg-white dark:bg-gray-900 shadow-md">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <Input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Type your question here..."
                  className="h-10"
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleAsk}
                    disabled={!question.trim()}
                    className="gap-2 bg-indigo-600"
                  >
                    <Send className="h-4 w-4 "/> Post Question
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Questions */}
        <div className="space-y-4">
          {questions.length === 0 ? (
            <Card className="py-8 text-center">
              <CardContent>
                <div className="text-gray-500">
                  No questions yet. Be the first to ask!
                </div>
                {user?.role === "student" && (
                  <Button className="mt-4 bg-indigo-600">Ask a Question</Button>
                )}
              </CardContent>
            </Card>
          ) : (
            questions.map((q) => (
              <Card
                key={q._id}
                className="overflow-hidden border border-indigo-100 bg-indigo-50/60 dark:bg-gray-800 hover:shadow-lg transition rounded-xl"
              >
                <div className="p-4">
                  <div className="flex items-start space-x-3">
                    <Avatar>
                      <AvatarImage src={q.user?.avatar} />
                      <AvatarFallback>
                        {q.user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold">{q.user?.name || "User"}</h4>
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                          {q.user?.role === "student" ? "Student" : "Instructor"}
                        </span>
                      </div>
                      <p className="mt-1">{q.text}</p>
                      <div className="mt-2 flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLikeQuestion(q._id)}
                          className="text-blue-600 dark:text-pink-400"
                        >
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {q.likes?.length || 0}
                        </Button>

                        {user?.role === "instructor" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setReplyTo(q._id === replyTo ? null : q._id)
                            }
                          >
                            <Reply className="h-4 w-4 mr-1" />
                            Reply
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Answers */}
                {q.answers?.length > 0 && (
                  <div className="border-t">
                    {q.answers.map((ans) => (
                      <div
                        key={ans._id}
                        className="p-4 pl-14 bg-green-50 dark:bg-gray-900 border-t border-green-100 dark:border-gray-700"
                      >
                        <div className="flex items-start space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={ans.instructor?.avatar} />
                            <AvatarFallback>
                              {ans.instructor?.name?.charAt(0) || "I"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h5 className="font-medium">
                                {ans.instructor?.name || "Instructor"}
                              </h5>
                              <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                                Instructor
                              </span>
                            </div>
                            <p className="mt-1 text-sm">{ans.text}</p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleLikeAnswer(ans._id)}
                              className="mt-2 text-blue-600 dark:text-pink-400"
                            >
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              {ans.likes?.length || 0}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Input */}
                {replyTo === q._id && (
                  <div className="p-4 pl-14 bg-blue-50 dark:bg-blue-900/20">
                    <div className="space-y-3">
                      <Input
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder="Write your answer..."
                        className="h-10"
                      />
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setReplyTo(null)}>
                          <X className="h-4 w-4 mr-1" /> Cancel
                        </Button>
                        <Button
                          onClick={() => handleReply(q._id)}
                          disabled={!reply.trim()}
                        >
                          <Send className="h-4 w-4 mr-1 bg-indigo-600"/> Post Answer
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const LoadingSkeleton = () => (
  <div className="max-w-4xl mx-auto p-4 space-y-4">
    {[...Array(3)].map((_, i) => (
      <Card key={i} className="p-4">
        <div className="flex items-start space-x-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-[100px]" />
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-4 w-[60%]" />
          </div>
        </div>
      </Card>
    ))}
  </div>
);

const ErrorState = () => (
  <div className="max-w-4xl mx-auto p-4 text-center">
    <div className="bg-red-50 text-red-600 p-4 rounded-lg">
      Failed to load questions. Please try again later.
    </div>
  </div>
);

export default QASection;

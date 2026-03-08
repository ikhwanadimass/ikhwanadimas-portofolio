
"use client"

import React from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit, where } from 'firebase/firestore';
import { format } from 'date-fns';
import { User } from 'lucide-react';

export function Comments() {
  const db = useFirestore();
  const commentsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, 'comments'),
      where('isApproved', '==', true),
      orderBy('submissionDate', 'desc'),
      limit(10)
    );
  }, [db]);

  const { data: comments, isLoading } = useCollection(commentsQuery);

  if (isLoading) return <div className="text-center p-4">Loading comments...</div>;
  if (!comments || comments.length === 0) return <div className="text-center p-4 text-muted-foreground italic">Belum ada komentar.</div>;

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <div key={comment.id} className="glass p-6 rounded-3xl space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="font-black text-sm">{comment.authorName}</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                {comment.submissionDate?.toDate ? format(comment.submissionDate.toDate(), 'dd MMM yyyy') : 'Recently'}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
            "{comment.commentText}"
          </p>
        </div>
      ))}
    </div>
  );
}
